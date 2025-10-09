import{v2 as cloudinary} from "cloudinary";
import fs from "fs";
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
});
const uploadOnCloudinary = async (localpath) => {
    try {
        if(!localpath) return null
        const result = await cloudinary.uploader.upload(localpath
            ,{
                resource_type: "auto",
            }
        );
        console.log(result.url);
        return result;
    } catch (error) {
        fs.unlinkSync(localpath)
        throw new Error("Cloudinary upload failed");
    }
};
export { cloudinary, uploadOnCloudinary };