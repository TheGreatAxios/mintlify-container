# Mintlify Container

Run Mintlify in a Docker container to bypass Node.js version conflicts. Perfect when you need Node v25+ for other tools (like gemini-cli) but Mintlify requires an older version.

## The Problem

- **Mintlify** doesn't work with Node.js v25+
- **Tools like gemini-cli** require Node.js v25+
- You can't have both Node versions easily on the same machine

## The Solution

Use Docker to run Mintlify in an isolated environment with Node.js v20, while your host machine runs Node.js v25+.

## Installation

### Option 1: Homebrew (Recommended)

```bash
brew tap YOUR_USERNAME/tap
brew install mintlify-container
```

### Option 2: Bun (Development)

```bash
git clone https://github.com/YOUR_USERNAME/mintlify-container.git
cd mintlify-container
bun install
bun run build
bun link
```

### Option 3: Build from source

```bash
git clone https://github.com/YOUR_USERNAME/mintlify-container.git
cd mintlify-container
bun build --compile --minify --outfile mintlify-container cli.ts
cp mintlify-container ~/.local/bin/
```

## Quick Start

1. **Navigate to your Mintlify project:**
   ```bash
   cd /path/to/your/mintlify-project
   ```

2. **Initialize config:**
   ```bash
   mintlify-container init
   ```

3. **Start Mintlify:**
   ```bash
   mintlify-container start
   ```

4. **Open your browser:**
   ```
   http://localhost:3000
   ```

## CLI Commands

```bash
mintlify-container start    # Start Mintlify in Docker (default)
mintlify-container build    # Build the Docker image
mintlify-container init     # Create config file in current directory
mintlify-container help     # Show help message
```

## Configuration

Create a `mintlify-container.config.json` in your project root:

```json
{
  "port": 3000,
  "projectPath": "."
}
```

- **port**: Port to expose (default: 3000)
- **projectPath**: Path to your Mintlify project, relative or absolute (default: current directory)

## Alternative: Docker Compose

If you prefer using Docker Compose directly:

1. **Edit `docker-compose.yml`** to point to your project:
   ```yaml
   volumes:
     - /path/to/your/mintlify-project:/mintlify-project:cached
   ```

2. **Start the container:**
   ```bash
   docker-compose up
   ```

## How It Works

★ Insight ─────────────────────────────────────
- **Isolation**: Docker creates a container with Node.js v20, completely separate from your host's Node.js v25+
- **Bun Executable**: The CLI is compiled to a standalone binary using Bun, making it fast and dependency-free
- **Volume Mounting**: Your project files are mounted into the container, so changes are reflected instantly
- **Port Forwarding**: The container's port 3000 is forwarded to your host's port 3000
─────────────────────────────────────────────────

## Requirements

- Docker installed and running
- A Mintlify project (with `mint.json` or similar config)
- Bun (if building from source)

## Troubleshooting

**Container won't start:**
- Ensure Docker is running: `docker ps`
- Check if port 3000 is already in use

**Changes not reflecting:**
- The volume uses `:cached` for performance. Try restarting the container if changes don't appear.

**Mintlify not found in container:**
- Rebuild the image: `mintlify-container build`

## Development

```bash
# Install dependencies
bun install

# Run in development mode
bun run dev

# Build standalone binary
bun run build

# The binary will be at: dist/mintlify-container
```

## Publishing a New Release

1. Update version in `package.json`
2. Tag the release: `git tag v1.0.0 && git push --tags`
3. Create GitHub release with the compiled binary
4. Update SHA256 in `mintlify-container.rb` formula
5. Submit PR to homebrew-core or update your tap
