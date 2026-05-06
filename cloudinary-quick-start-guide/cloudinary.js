import { v2 as cloudinary } from 'cloudinary'

const uploadImage = async (filePath) => {
    try {

        cloudinary.config({ 
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
            api_key: process.env.CLOUDINARY_API_KEY, 
            api_secret: process.env.CLOUDINARY_API_SECRET
        });
        const result = await cloudinary.uploader.upload(`${filePath}`, {
            use_filename: true,
            unique_filename: true
        })

        console.log(result)
        return result
    } catch (error) {
        console.log('Upload failed: ',error)
    }
}

export {uploadImage}