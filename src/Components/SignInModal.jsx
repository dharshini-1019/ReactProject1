import React, { useState } from 'react';
import { Link } from 'react-router-dom';


export default function SignInModal({ onClose, onLogin }){
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');


const handleSubmit = (e)=>{
e.preventDefault();
// Mock auth: check localStorage for registered user
const registered = JSON.parse(localStorage.getItem('dazzle_user'));
if(registered && registered.email === email && registered.password === password){
onLogin(registered);
} else {
alert('Invalid credentials or user not registered. You can Sign Up.');
}
}


return (
<div className="modal-overlay">
<div className="modal">
<button className="modal-close" onClick={onClose}>✕</button>
<h2>Sign In</h2>
<form onSubmit={handleSubmit} className="form">
<label>Email</label>
<input value={email} onChange={(e)=> setEmail(e.target.value)} required />


<label>Password</label>
<input type="password" value={password} onChange={(e)=> setPassword(e.target.value)} required />


<div className="modal-actions">
<button className="btn" type="submit">Sign In</button>
<Link to="/registration" onClick={onClose} className="link">Sign Up</Link>
</div>
</form>
</div>
</div>
);
}