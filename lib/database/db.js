const username=process.env.myusername
const password=process.env.mypassword

if(!username||!password){
    throw new Error("database is not connected")
}

export const connectString=`mongodb+srv://${username}:${password}@cluster0.fatxgox.mongodb.net/SBM?retryWrites=true&w=majority&appName=Cluster0`