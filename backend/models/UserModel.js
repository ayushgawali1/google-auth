import mongoose from 'mongoose';


const UserSchema = new mongoose.Schema({
    name: {
        type: String
    },
    email: {
        type: String
    },
    image: {
        type: String
    }
});

const UserModel = mongoose.model.UserData || mongoose.model('UserData', UserSchema);

export default UserModel;
