import mongoose, { Schema, Document, Types } from "mongoose";


interface IVote {
  user: Types.ObjectId;
  votedAt: Date;
}


export interface Female_Actor extends Document {
    username?: string;
    fullName: string;
    img?: string;
    votes?: number;
    votedBy?: IVote[];
    popularDaramas?: Types.ObjectId[];
    isActive?: boolean;
    createdAt?: Date;
    updatedAt?: Date;


}


const Female_actorSchema: Schema<Female_Actor> = new Schema({
    username: {
        type: String,
        lowercase: true,
        trim: true,
    },

    fullName: {
        type: String,
        required: true,
        trim: true,
        index: true
    },

    img: {
        type: String,
        default: "https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg"
    },
    popularDaramas: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Darama"
        }
    ],
    votedBy: [
        {
            user: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            },
            votedAt: {
                type: Date,
                default: Date.now
            }
        }
    ],

    votes: {
        type: Number,
        default: 0
    },
    isActive: {
        type: Boolean,
        default: false
    }

}, { timestamps: true })


export const Female_actor = (mongoose.models.Female_actor as mongoose.Model<Female_Actor>) || (mongoose.model<Female_Actor>("Female_actor", Female_actorSchema))

