import React from 'react'
import "../css/noteshow.css"
const NoteShow = ({handleClicktocloseNote}) => {
  return (
    <div className='main8425ksdj'>

        <div className="projectNote">
    <h3>Important Notice :</h3>

    <p>
        Please use the <strong>Preview Projects</strong> option to view
        the project contents whenever possible.
    </p>

    <p>
        Uploading a project may sometimes cause conflicts due to
        <strong> persistent storage issues</strong>,
        <strong> API token limitations</strong>, or other
        environment-related problems.
    </p>

    <p>
        For the best experience, please select a project from
        <strong> Preview Projects</strong> first. If your project is not
        available there, you can upload it manually.
    </p>

    <p>
        Please be patient while your project is being uploaded and
        processed, especially for larger projects.
    </p>
</div>
<div className="contactLinks">
    <div
        className="contactItem"
        onClick={() => { window.location.href = "mailto:thebeasthand@gmail.com"; }}
    >
     Email
    </div>

    <div
        className="contactItem"
        onClick={() => window.open("https://github.com/manojkl200627", "_blank")}
    >
        GitHub
    </div>

    <div
        className="contactItem"
        onClick={() => window.open("https://www.linkedin.com/in/manoj-k-l-8178182b2/", "_blank")}
    >
        LinkedIn
    </div>

</div>
    <button className="closethenoteshow" onClick={handleClicktocloseNote}>Okay!</button>
    </div>
  )
}

export default NoteShow