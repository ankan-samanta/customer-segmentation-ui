import React from 'react'
import Section1 from "./components/Section1/Section1";
import Section2 from './components/Section2/Section2';
const users = [
  {
    img:"https://plus.unsplash.com/premium_photo-1661583687357-f047d7f7b399?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIwfHx8ZW58MHx8fHx8",
    intro:"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Architecto laborum, dignissimos labore necessitatibus dolor eaque fuga atque quo porro vero.",
    tag:"Satisfied"
  },
  {
    img:"https://plus.unsplash.com/premium_photo-1661585502628-7df115298d3c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI2fHx8ZW58MHx8fHx8",
    intro:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis culpa nulla pariatur, ullam voluptatem quae quidem obcaecati quasi ipsa deserunt?",
    tag:"Underserved"
  },
  {
    img:"https://plus.unsplash.com/premium_photo-1661666962678-faa6afa3d796?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM3fHx8ZW58MHx8fHx8",
    intro:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorum dolorem accusantium, sit eius corporis inventore deleniti ex nisi libero commodi.",
    tag:"Underbanked"
  },
  {
    img:"https://plus.unsplash.com/premium_photo-1661663119167-9bc55fa57d0e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDYyfHx8ZW58MHx8fHx8",
    intro:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit fugit at facilis. Iste pariatur perspiciatis eum quae exercitationem non odit.",
    tag:"single"
  }
]
const App = () => {
  return (
    <div className='bg-blue-100' >
      <Section1 user={users}/>
    </div>
  )
}

export default App