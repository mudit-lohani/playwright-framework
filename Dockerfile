# Matches your exact @playwright/test version (1.64.1)
FROM mcr.microsoft.com/playwright:v1.64.1-noble

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
ENV PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1
RUN --mount=type=cache,target=/root/.npm \
    npm ci --no-audit --no-fund

# Copy your tests, playwright.config.ts, and framework files
COPY . .

# Run your Playwright test suite
CMD ["npx", "playwright", "test"]
