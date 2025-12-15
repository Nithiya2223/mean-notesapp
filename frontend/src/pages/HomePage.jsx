import React from 'react'
import NavBar from '../components/NavBar'
import { useState } from 'react'
import { useEffect } from 'react';
import api from '../lib/axios';
import RateLimited from '../components/RateLimited';
import toast from 'react-hot-toast';
import NoteCard from '../components/NoteCard';

const HomePage = () => {
  const [isRatelimited, setIsRateLimited] = useState(false);
  const [notesList, setNotesList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    const fetchnotesList = async ()=>{
      try{
        const res = await api.get('/notes');
        setNotesList(res.data.data)
        setIsRateLimited(false)
      } catch(error){
        console.error("error in fetching notes")
        if(error.status == 429){
          setIsRateLimited(true);
        }else{
          toast.error(error.response.message)
        }
      } finally{
        setLoading(false)
      }
    }

    fetchnotesList();
  }, []);

  return (
    <div className='min-h-screen'>
        <NavBar />
        {isRatelimited && <RateLimited/>}
        {notesList.length ==0 && !isRatelimited && (
          <h2 className='text-center mx-auto w-full mt-10 font-bold'>No Notes found. Go ahead and create one</h2>
        )}
        <div className='max-w-7xl mx-auto p-4 mt-6'>
          {loading && <div className='text-center text-primary py-10'>Loading notes...</div>}
          {!loading && !isRatelimited && (
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {notesList.map((note)=>(
                <NoteCard key={note._id} note={note} setNotesList={setNotesList}/>
              ))}
            </div>
          )}
        </div>
    </div>
  )
}

export default HomePage
