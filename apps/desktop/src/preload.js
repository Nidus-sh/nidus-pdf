"use strict";

const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("nidusPdfDesktop", {
  platform: process.platform,
  versions: {
    electron: process.versions.electron,
  },
});
