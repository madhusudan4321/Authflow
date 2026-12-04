import mongoose from "mongoose"
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true

        },

        password: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
);// mongoose.Schema consists of two main arguments 1. first object: Schema Definition and 2.Second object: Schema Options
//Schema definitions: this defines what fields each user document should contian the rules associated with those fields. eg. for rules : 
/**
 * type: String - value must be a string,
 * required: true - field is required,
 * trim: true - Removes leading and trailing whitespaces
 * lowercase: true - converts the email to lowercase
 * unique: true - creates a unique database index so duplicate emails are rejected
 **/

//Schema Options (this one is optional): This defines the additional configuration for the entire Schema for example: 
/**
 * timestamps: true - automatically adds two fields to every User document. 1. createdAt : stores when the document was created, 2. updatedAt : stores when the document was last updated
 */

// it takes at max two objects as parameters!
const User = mongoose.models.User || mongoose.model("User",userSchema);
export default User;