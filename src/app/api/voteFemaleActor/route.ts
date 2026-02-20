import dbConnect from "@/lib/dbConnect";
import { Female_actor } from "@/models/Female_Actor_model";
import { User } from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";


export async function POST(request: Request) {
    await dbConnect()
    const session = await getServerSession(authOptions);
    // console.log(session);
    const { actId } = await request.json()

    if (!session) {
        return Response.json({ message: "Unauthorized" }, { status: 401 });
    }
    const userId = session.user._id;
    const userAlreadyVoted:any = await User.findById(userId)
    


    const femaleActorId = actId
    console.log(femaleActorId);

    const VotedFemaleActor:any = await Female_actor.findById(femaleActorId)
    if (userAlreadyVoted.isVotedFemaleActor) {
        return Response.json({ message: `User already Voted ` }, { status: 201 });
    }
    if (VotedFemaleActor) {
        VotedFemaleActor.votedBy.push({ user: userId })
        VotedFemaleActor.votes += 1
        await VotedFemaleActor.save()
        userAlreadyVoted.isVotedFemaleActor = true
        await userAlreadyVoted.save()
        return Response.json({ message: `You Voted ${VotedFemaleActor.fullName}` }, { status: 200 });
    } else {
        return Response.json({ message: "Something went wrong" }, { status: 500 });
    }



}