// Cuts one person out of a photograph with the Mac's own Vision framework
// and writes their mask. The person is the one under the given point.
// swift scripts/lift-person.swift <photo> <mask.png> <x> <y>   (x, y in pixels from top left)
import Vision
import CoreImage
import AppKit
let a = CommandLine.arguments
let url = URL(fileURLWithPath: a[1])
let ci = CIImage(contentsOf: url)!
let px = Int(a[3])!, py = Int(a[4])!
let req = VNGeneratePersonInstanceMaskRequest()
let h = VNImageRequestHandler(ciImage: ci)
try h.perform([req])
guard let r = req.results?.first else { print("no people"); exit(1) }
print("people:", r.allInstances.count)
let ctx = CIContext()
for inst in r.allInstances {
  let buf = try r.generateScaledMaskForImage(forInstances: IndexSet(integer: inst), from: h)
  let m = CIImage(cvPixelBuffer: buf)
  let cg = ctx.createCGImage(m, from: m.extent)!
  let rep = NSBitmapImageRep(cgImage: cg)
  // NSBitmapImageRep is top-left origin.
  let v = rep.colorAt(x: px, y: py)?.usingColorSpace(.deviceRGB)?.redComponent ?? 0
  print("instance", inst, "value at point", v)
  if v > 0.5 {
    try rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: a[2]))
    print("wrote", a[2]); exit(0)
  }
}
print("no person at that point"); exit(1)
