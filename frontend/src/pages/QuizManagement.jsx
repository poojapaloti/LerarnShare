
import React,{useState} from "react";
import api from "../services/api";
import StatusMessage from "../components/StatusMessage";
const blank={question:"",option_a:"",option_b:"",option_c:"",option_d:"",correct_answer:"A",marks:1};
export default function QuizManagement(){
 const [title,setTitle]=useState(""),[description,setDescription]=useState(""),[questions,setQuestions]=useState([{...blank}]),[error,setError]=useState(""),[message,setMessage]=useState("");
 function update(i,k,v){setQuestions(old=>old.map((q,n)=>n===i?{...q,[k]:v}:q));}
 async function submit(e){e.preventDefault();setError("");setMessage("");try{await api.post("/quizzes",{title,description,questions});setTitle("");setDescription("");setQuestions([{...blank}]);setMessage("Quiz created successfully.");}catch(e){setError(e.response?.data?.message||"Could not create quiz.");}}
 return <div className="dashboard-page"><h1>Quiz Management</h1><p>Create practice quizzes for students.</p>{error&&<StatusMessage type="error" message={error}/ >}{message&&<StatusMessage type="success" message={message}/>}<form className="content-card form-stack" onSubmit={submit}>
 <input required placeholder="Quiz title" value={title} onChange={e=>setTitle(e.target.value)}/><textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)}/>
 {questions.map((q,i)=><section className="content-card" key={i}><h3>Question {i+1}</h3><textarea required placeholder="Question" value={q.question} onChange={e=>update(i,"question",e.target.value)}/>{["a","b","c","d"].map(k=><input key={k} required placeholder={`Option ${k.toUpperCase()}`} value={q[`option_${k}`]} onChange={e=>update(i,`option_${k}`,e.target.value)}/>)}
 <label>Correct option<select value={q.correct_answer} onChange={e=>update(i,"correct_answer",e.target.value)}>{["A","B","C","D"].map(x=><option key={x}>{x}</option>)}</select></label>
 <input type="number" min="1" value={q.marks} onChange={e=>update(i,"marks",Number(e.target.value))}/>
 {questions.length>1&&<button type="button" className="danger-btn" onClick={()=>setQuestions(old=>old.filter((_,n)=>n!==i))}>Remove Question</button>}</section>)}
 <button type="button" className="secondary-btn" onClick={()=>setQuestions(old=>[...old,{...blank}])}>Add Question</button><button className="primary-btn">Create Quiz</button>
 </form></div>;
}
