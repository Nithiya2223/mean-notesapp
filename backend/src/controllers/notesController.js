import Note from "../models/Note.js"

export async function getAllNotes(req,res){
    try{
        const notes = (await Note.find());
        res.status(200).json({data: notes})
    }catch(error){
        console.error(error);
        console.error("Error in getting notes");
        res.status(500).json({message: "Internal server error"})
    }
}

export async function getSingleNote(req,res){
    try{
        const note = await Note.findById(req.params.id);
        if(!note) return res.status(404).json({message: `${req.params.id} not found`,status: 200})
        res.status(200).json({data: note, message: "note retrived successfully", status: 500})
    }catch(error){
        console.error(error);
        res.status(500).json({message: "Internal server error", status: 500})
    }
}

export async function createNote(req,res){
    try{
        const {title, content} = req.body;
        const newNote = new Note({title, content});
        await newNote.save();
        res.status(201).json({message: "note created successfully"});
    }catch(error){
        console.log(error);
        console.error("Error in getting notes");
        res.status(500).json({message: "Internal server error"});
    }
}

export async function updateNote(req,res){
    try{
        const {title, content} = req.body;
        const updateNote = await Note.findByIdAndUpdate(req.params.id, {title, content}, {new: true});
        if(!updateNote) return res.status(404).json({message: "id not found"});
        res.status(200).json({data: updateNote,message: "note updated successfully"});
    }catch(error){
        console.error("Error in getting notes");
        res.status(500).json({message: "Internal server error"});
    }
}


export async function deleteNote(req,res){
    try{
        const deleteNote = await Note.findByIdAndDelete(req.params.id);
        if(!deleteNote) return res.status(404).json({message: "id note found"});
        res.status(200).json({message: "deleted successfully"})
    }catch(error){
        console.error("Error in getting notes");
        res.status(500).json({message: "Internal server error"})
    }
}