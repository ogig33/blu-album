// Block "3 Manual" (test-cases.md): doorbell, library rescan, test preset, reboot, playlist restore, clear history,
// statistics, rebuild index, UpdateDNS, radio favourites, playurl, firmware upgrade, library id, test sound, setup and
// grouping requests, test share, preset order, quality while paused (M01–M47). Every request is skipped unless runManual is set (config.json or
// RUN_MANUAL=1), also when it is run on its own; run single requests with --test-name-pattern.
require("./manual/manual");
