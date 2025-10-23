import React from 'react';
import { Link } from 'react-router-dom';


export default function DropdownMenu(){
return (
<div className="dropdown">
<Link to="/services/women">Women</Link>
<Link to="/services/men">Men</Link>
<Link to="/services/kids">Kids</Link>
<Link to="/services/accessories">Accessories</Link>
</div>
);
}