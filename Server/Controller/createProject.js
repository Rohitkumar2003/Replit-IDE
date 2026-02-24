import uuid4 from "uuid4"
import util from 'util'
import child_process from "child_process";
import fs from 'fs/promises'

const execPromisified  = util.promisify(child_process.exec);

export const cretateProjectLocally = async (req,res) => {
     try {

 // 1. create a unique id and then inside the projecs folder create a new folder that id
        const projectId = uuid4();
        await fs.mkdir(`./Projects/${projectId}`)
        console.log(`Project Id:${projectId}`)
      
// 2. After this call to the npm create vite command newly created Projects Folder
        const response = execPromisified('npm create vite@latest ReactPlaygroud -- -- template react', {
            cwd:`./Projects/${projectId}`
        })
        
      
        return res.status(200).json({
            succes:true,
            message:'Local Project Created Successfull...',
            data:projectId
        })
    
       

    } catch (error) {
        console.log(`Facing issue on Create  Project`, error)
        return res.json({
            success:false, 
            message:`Internal server Error!`
        })
    }
}


// export const createReactProject = async (req, res) => {
//     try {
        
//     } catch (error) {
//         console.log(`Facing issue on Create React Project`, error)
//         return res.json({
//             success:false, 
//             message:`Internal server Error!`
//         })
//     }
// } 