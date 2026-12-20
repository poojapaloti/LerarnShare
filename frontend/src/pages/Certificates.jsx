import React,{useEffect,useState} from "react";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";
import "./certificates-print.css";
export default function Certificates(){
 const [items,setItems]=useState([]),[error,setError]=useState(""),[loading,setLoading]=useState(true);
 useEffect(()=>{api.get("/certificates").then(r=>setItems(r.data.certificates||[])).catch(e=>setError(e.response?.data?.message||"Could not load certificates.")).finally(()=>setLoading(false));},[]);
 return <StatusMessage loading={loading} error={error}><div className="dashboard-page"><h1>My Certificates</h1><p>Certificates earned by completing LearnShare courses.</p>
 {items.length?items.map(c=><article className="content-card certificate-card" key={c.id}>
  <div className="certificate-print" id={`certificate-${c.id}`}>
   <div className="certificate-border"><p className="certificate-brand">LEARNSHARE</p><p className="certificate-kicker">CERTIFICATE OF COMPLETION</p><h1>Certificate of Achievement</h1><p className="certificate-small">This certificate is proudly presented to</p><h2>{c.student_name||"Learner"}</h2><p className="certificate-small">for successfully completing the course</p><h3>{c.course_title||"LearnShare Course"}</h3><p className="certificate-small">Issued on {new Date(c.issued_at).toLocaleDateString()}</p><p className="certificate-code">Certificate ID: {c.certificate_code}</p><p className="certificate-signature">LearnShare Learning Platform</p></div>
  </div>
  <button className="no-print" onClick={()=>{document.body.classList.add("printing-certificate");window.print();window.setTimeout(()=>document.body.classList.remove("printing-certificate"),500);}}>Print / Save as PDF</button>
 </article>):<div className="content-card"><p>No certificates issued yet. Complete every lesson in an enrolled course to become eligible.</p></div>}
 </div></StatusMessage>;
}
