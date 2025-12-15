import { useState, useEffect } from "react"
import { useNavigate, useParams, Link } from "react-router";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { LoaderIcon, ArrowLeftIcon, Trash2Icon } from 'lucide-react'


const NoteDetailsPage = () => {
  const [notes, setNotes] = useState();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();
  useEffect(() => {
    const fetchNoteDetails = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/notes/${id}`);
        setNotes(res.data.data);
      } catch (error) {
        if (error.status == 429) {
          toast.error("Slow Down");
        } else {
          toast.error(error.response.data.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNoteDetails();
  }, []);

  const handleDelete = async(e)=>{
    e.preventDefault();
    if(!window.confirm("Are you sure you want to delete this note?")) return;
    try{
      await api.delete(`notes/${id}`);
      navigate("/");
      toast.success("Note deleted successfully")
    }catch(error){
      if(error.status == 429){
        toast.error("Slow down")
      }else{
        toast.error(error.response.data.message)
      }
    }
  };

  const handleSubmit = async () => {
    if (!notes.title || !notes.content) {
      toast.error("All fields are required");
      return;
    }
    setLoading(true);
    try {
      await api.put(`/notes/${id}`, notes);
      toast.success("note updated successfully");
      navigate('/');
    } catch (error) {
      if (error.status == 429) {
        toast.error("Slow Down");
      } else {
        toast.error(error.response.data.message);
      }
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <Link to={"/"} className="btn btn-ghost mb-6">
              <ArrowLeftIcon className="size-5" /> Back to Notes
            </Link>
            <button className="btn btn-error btn-outline" onClick={handleDelete}>
              <Trash2Icon className="size-5"/>
              Delete Note
            </button>
          </div>
          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Edit Note</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Title</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter the Title"
                    className="input input-bordered"
                    value={notes.title}
                    onChange={(e) => setNotes({ ...notes, title: e.target.value })}
                  />
                </div>
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Content</span>
                  </label>
                  <textarea
                    placeholder="Write your note here ..."
                    className="textarea textarea-bordered"
                    value={notes.content}
                    onChange={(e) => setNotes({ ...notes, content: e.target.value })}
                  />
                </div>
                <div className="card-actions justify-end">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? "..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NoteDetailsPage
