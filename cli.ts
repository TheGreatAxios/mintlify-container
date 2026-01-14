#!/usr/bin/env bun

import { $ } from "bun";
import fs from "fs";
import path from "path";

const CONFIG_FILE = "mintlify-container.config.json";

interface Config {
  port: number;
  projectPath: string;
}

function loadConfig(): Config {
  if (fs.existsSync(CONFIG_FILE)) {
    return JSON.parse(fs.readFileSync(CONFIG_FILE, "utf8"));
  }
  return {
    port: 3000,
    projectPath: process.cwd(),
  };
}

async function buildImage() {
  console.log("Building Mintlify Docker image...");
  try {
    await $`docker build -t mintlify-container .`;
    console.log("✓ Image built successfully");
  } catch (error: any) {
    console.error("✗ Failed to build image:", error.message);
    process.exit(1);
  }
}

async function startContainer(config: Config) {
  const absPath = path.resolve(config.projectPath);

  console.log(`Starting Mintlify in Docker...`);
  console.log(`Project path: ${absPath}`);
  console.log(`Port: ${config.port}`);

  try {
    await $`docker run --rm -p ${config.port}:3000 -v ${absPath}:/mintlify-project:cached -w /mintlify-project mintlify-container mintlify dev --port 3000 --host 0.0.0.0`;
  } catch (error: any) {
    console.error("✗ Failed to start container:", error.message);
    process.exit(1);
  }
}

function createConfig() {
  const defaultConfig: Config = {
    port: 3000,
    projectPath: process.cwd(),
  };
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(defaultConfig, null, 2));
  console.log(`✓ Created ${CONFIG_FILE}`);
  console.log("  Edit this file to customize port and project path");
}

async function main() {
  const command = process.argv[2] || "start";

  switch (command) {
    case "build":
      await buildImage();
      break;
    case "start":
      const config = loadConfig();
      await startContainer(config);
      break;
    case "init":
      createConfig();
      break;
    case "help":
      console.log(`
Mintlify Container CLI

Usage:
  mintlify-container [command]

Commands:
  start    Start Mintlify in Docker (default)
  build    Build the Docker image
  init     Create config file in current directory
  help     Show this help message

Config file (mintlify-container.config.json):
  {
    "port": 3000,           // Port to expose
    "projectPath": "."      // Path to your Mintlify project (relative or absolute)
  }

Example:
  cd your-mintlify-project
  mintlify-container init
  mintlify-container start
      `);
      break;
    default:
      console.error(`Unknown command: ${command}`);
      console.log('Run "mintlify-container help" for usage');
      process.exit(1);
  }
}

main();
