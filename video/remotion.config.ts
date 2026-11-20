import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
/* H.264 in an MP4, which is what a website <video> and every social
   platform want. CRF 20 keeps flat navy backgrounds free of banding
   without making the file large. */
Config.setCodec("h264");
Config.setCrf(20);
