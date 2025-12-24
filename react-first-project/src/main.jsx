
import { createRoot } from 'react-dom/client'

let div = document.getElementById('root');

let Header = () => {
  return (
    <h1>Welcome to My App</h1>
  )
}
let Paragraph = () => {
  return (
    <p>This is a simple React application.</p>
  )
}
let ListItems = () => {
  return (
    <ul>
      <li>Item 1</li>
      <li>Item 2</li>
      <li>Item 3</li>
    </ul>
  )
}

let Image = () => {
  return (
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT-onLxdUycaHXXR4XDV8ZygSjMuIlwuK8Hw&s" alt="Car Image" />
  )
}
let Table = () => {
  return (
    <table>
      <tr>
        <td>Dates</td>
        <td>1-Dec-2025</td>
        <td>2-Dec-2025</td>
        <td>3-Dec-2025</td>
        <td>4-Dec-2025</td>
        <td>5-Dec-2025</td>
      </tr>
      <tr>
        <td>Subjects</td>
        <td>English</td>
        <td>Mathematics</td>
        <td>Science</td>
        <td>History</td>
        <td>Geography</td>
      </tr>
    </table>
  )
}


createRoot(div).render(
  <div>
    < Header />
    < Paragraph />
    < ListItems />
    < Image />
    < Table />
  </div>
)
