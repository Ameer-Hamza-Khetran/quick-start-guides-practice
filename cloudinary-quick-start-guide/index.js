import dotenv from 'dotenv'
dotenv.config();
import { uploadImage } from "./cloudinary.js";

uploadImage('./public/sample-image.jpg')