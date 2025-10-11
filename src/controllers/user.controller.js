import AsyncHandler from "../utils/AsyncHandler.js";
import { upload } from "../middleware/multer.middleware.js";
import { User } from "../models/user.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import{ APIErrors } from "../utils/ApiErrors.js";
import ApiResponse from "../utils/ApiResponse.js";

 const registerUser = AsyncHandler(async (req, res) => {
  res.status(200).json({
    message: "User registered successfully"
  })
    // create user input username email etc from front end
    const { username, email, password, avatar, fullname, coverimage } = req.body;
console.log(req.body);
    // check validation
    if([
      username, email, password, avatar, fullname].some(field => !field)) {
      res.status(400);
      throw new APIErrors("Please fill in all required fields");
    }
    // check if user already exists
    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    if(userExists) {
      throw new APIErrors(400, "User already exists");
    }
    // import files using multer avatar
    const avatarlocalpath = req.files.avatar[0]?.path;
    const coverimagelocalpath = req.files.coverimage[0]?.path;
    // check if files are at localpath or not
    if(!avatarlocalpath) {
      throw new APIErrors(400, "Please upload an avatar");
    }
    //upload to cloudinary
    const uploadAvatar = await uploadOnCloudinary(avatarlocalpath);
    const uploadCoverImage = await uploadOnCloudinary(coverimagelocalpath);
    // validate if image added to cloudinary
    if(!uploadAvatar?.url) {
      throw new APIErrors(500, "Failed to upload avatar");
    }
    //create user on db
    const user = await User.create({
      username,
      email,
      fullname,
      password,
      avatar: uploadAvatar?.url,
      coverimage: uploadCoverImage?.url,
    });
    // remove password and tokens from user object
    const createdUser = await User.findById(user._id).select("-password -refreshTokens");
    if(!createdUser) {
      throw new APIErrors(500, "something went wrong user not created");
    }
    res.status(201).json(
      new ApiResponse(true, "User registered successfully", createdUser)
    );

 });
 export { registerUser };