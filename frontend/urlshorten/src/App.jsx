import {useState, useEffect} from "react";
function App() {
  const [issubmit,setissubmit] = useState(false);
  const [url,seturl] = useState("");
  const [database,setdatabase] = useState([]);
  const [isModalopen,setisModalopen] = useState(false);
  const [newurl,setnewurl] = useState("");
  const [selectedshortcode,setselectedshortcode] = useState("")

  const updatingurl = async(e,shortcode) =>{
    e.preventDefault();
    const formData = new FormData();
    formData.append('updated_url',newurl)
    try{
      const response = await fetch(`sample/update/${shortcode}`,
        {
          method: 'PUT',
          body: formData,
        }
      )
      const message = await response.json()
      setisModalopen(false);
      window.location.reload();
      console.log(message)
    }catch(err){
      alert(err)
    }
  }
  const deleteurl = async(shortcode) =>{
    try{
      const response = await fetch(`sample/delete/${shortcode}`,
        {
          method:'DELETE',
        }
      )
      window.location.reload();
    }catch(err){
      alert(err)
    }
  }
  const clickcode = async(shortcode) => {
    try{
      const response = await fetch(`sample/retrieve/${shortcode}`)
      const message = await response.json()
      window.open(message.original,'_blank');
      window.location.reload();
    }catch(err){
      alert(err)
    }
  }
  const ur_shorten = async(e) =>{
    const formData = new FormData()
    formData.append('url_long',url)
    console.log(formData)
    try{
      const response = await fetch('sample/create_url',{
          method: 'POST',
          body: formData,
        }
      )
      const message = await response.json()
      console.log(message)
    }catch(err){
      console.log(err)
      alert(err)
    }
  }
  const getall = async(e) =>{
    try{
      const response = await fetch('sample/getallurl',
        {
          method:'GET'
        }
      )
      const allurl = await response.json()
      setdatabase(allurl)
    }catch(err){
      alert(err)
    }
  }
  useEffect(()=>{
    getall();
  },[])
  return (
    <>
      <div className = "flex justify-center">
        <h1 className = "text-5xl font-mono">URL Shorten Website</h1>
      </div>
      <form onSubmit={ur_shorten}>
        <div className = "flex justify-center px-100">
          <textarea 
          name="url" 
          id="url" 
          rows = {3} 
          required value = {url} 
          placeholder="Input long url...." 
          onChange={(e)=>seturl(e.target.value)}
          className = "w-full bg-white/50 border border-b-emerald-950 rounded"></textarea>
        </div>
        <div className = "flex justify-center p-2.5">
          <button type = "submit" 
          className = "text-black bg-amber-200 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-2xl text-sm px-6 py-2.5 focus:outline-none">Submit</button>
        </div>
      </form>
      <div className="flex flex-col top-4 font-mono px-25">
        <div className="overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 sm:px-6 lg:px-8">
            <div className="overflow-hidden">
              <table className="min-w-full text-left text-sm font-light">
                <thead className="border-b font-medium dark:border-neutral-500">
                  <tr>
                    <th scope="col" className="px-6 py-4">Original</th>
                    <th scope="col" className="px-6 py-4">URL Shorten</th>
                    <th scope="col" className="px-6 py-4">Access Counts</th>
                    <th scope="col" className="px-6 py-4">Option</th>
                  </tr>
                </thead>
                <tbody>
                  {database.map((database) => (
                    <tr key = {database.id} className="border-b dark:border-neutral-500">
                    {/*This is for the content inside*/}
                      <td className="whitespace-nowrap px-6 py-4">{database.url}</td>
                      <td 
                      onClick = {() => clickcode(database.shortcode)} 
                      className="whitespace-nowrap px-6 py-4 cursor-pointer">
                      {database.shortcode}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">{database.statistics}</td>
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className = "space-x-5">
                          <button 
                            className = 'cursor-pointer border-2 px-5 py-2.5 rounded-xl bg-amber-200' 
                            onClick = {() => deleteurl(database.shortcode)}
                          >
                            Delete
                          </button>

                          <button
                            className ='cursor-pointer border-2 px-5 py-2.5 rounded-xl bg-amber-200' 
                            onClick = {()=> {
                              setisModalopen(true); 
                            }}
                          >
                            Update
                          </button>
                          {isModalopen ? 
                            <div className = "fixed inset-0 z-50 flex items-center justify-center bg-black/50" >
                              <div className = "bg-amber-200 border-2 rounded-2xl p-10 w-96">
                                <p className = "flex justify-center items-center py-0.5 font-bold text-2xl">Update the URL</p>
                                <form onSubmit={(e) => updatingurl(e,database.shortcode)}>
                                  <div>
                                    <textarea 
                                      name="url" 
                                      id="url" 
                                      rows = {3} 
                                      required value = {newurl} 
                                      placeholder="Input the Update URL" 
                                      onChange={(e)=>setnewurl(e.target.value)}
                                      className = "w-full bg-white/50 border border-b-emerald-950 rounded"></textarea>
                                  </div>
                                  <div className = "flex gap-3.5 justify-center">
                                    <button 
                                      type="button"
                                      onClick = {() => setisModalopen(false)}
                                      className = "rounded-2xl border-2 bg-amber-300 p-2.5 cursor-pointer">
                                      Cancel
                                    </button>
                                    <button 
                                      type="submit"
                                      className = "rounded-2xl border-2 bg-amber-300 p-2.5 cursor-pointer">
                                      Submit
                                    </button>
                                  </div>
                                </form>
                              </div>
                            </div>  
                        : ""}
                        </div>
                      </td>
                    </tr>
                  ))}   
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
