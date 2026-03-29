/**
 * Note: When using Remotion, the config file dictates options
 * like how the rendering behaves. For this project, standard options
 * are fine, but could be customized here.
 */
import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setChromiumDisableWebSecurity(true);
