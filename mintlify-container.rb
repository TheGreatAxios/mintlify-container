# Homebrew Formula for mintlify-container
# Install: brew install yourusername/tap/mintlify-container

class MintlifyContainer < Formula
  desc "Run Mintlify in a Docker container to bypass Node version conflicts"
  homepage "https://github.com/YOUR_USERNAME/mintlify-container"
  url "https://github.com/YOUR_USERNAME/mintlify-container/archive/refs/tags/v1.0.0.tar.gz"
  sha256 "PLACEHOLDER_SHA256" # Run: sha256sum mintlify-container-v1.0.0.tar.gz
  license "MIT"

  depends_on "docker"
  depends_on "bun"

  def install
    # Build the binary with bun
    system "bun", "build", "--compile", "--minify",
           "--outfile", "mintlify-container", "cli.ts"

    # Install binary
    bin.install "mintlify-container"

    # Install Dockerfile and docker-compose.yml for users who want them
    pkgshare.install "Dockerfile", "docker-compose.yml"
  end

  test do
    system bin/"mintlify-container", "help"
  end
end
