# Cloudinary Quick Start Guide

A hands-on learning project for uploading images to Cloudinary using the **CLI** and **Node.js SDK**.

## What I Learned

- Configuring Cloudinary credentials via environment variables
- Uploading images programmatically using the Cloudinary Node.js SDK
- Using `dotenv` to manage API secrets securely

## Project Structure

```
cloudinary-quick-start-guide/
├── public/
│   └── sample-image.jpg     # Test image for upload
├── cloudinary.js            # Cloudinary config & upload logic
├── index.js                 # Entry point — triggers the upload
├── package.json
├── .env                     # API credentials (not committed)
└── .gitignore
```

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure `.env`**
   ```env
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

3. **Run the upload**
   ```bash
   node index.js
   ```

## How It Works

`cloudinary.js` initializes the SDK using credentials from `.env` and uploads a given file path with `cloudinary.uploader.upload()`. `index.js` loads the env vars via `dotenv` and calls the upload function with the sample image.

## Dependencies

| Package | Purpose |
|---|---|
| `cloudinary` | Official Cloudinary Node.js SDK |
| `dotenv` | Load environment variables from `.env` |
