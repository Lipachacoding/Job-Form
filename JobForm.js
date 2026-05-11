import React, {useState} from 'react';

const JobForm = () => {
    const [jobTitle, setJobTitle] = useState("");
    const [category, setCategory] = useState("");
    const [status, setStatus] =useState("start");

    const handleSubmit = (e) => {
        e.preventDefault();

        //Validation
        if (!jobTitle || !category || !status) {
            alert("Please fill all fields");
            return;
        }

        const jobData = {
            title: jobTitle,
            category,
            status,
        };

        console.log("New Job Added:" , jobData);

        //reset form
        setJobTitle("");
        setCategory("");
        setStatus("");
    };

  return (
    <div className="form-header">
        <form onSubmit={handleSubmit}>
            {/*job title input*/}
            <input
                type="text"
                className='bot-input'
                placeholder='Enter the Job'
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}            
            />

            {/*category Buttons */}

            <div className='form-details'>
                <div classname="botton-line">
                    <button type="button" onClick={() => setCategory("Read Emails")}
                    >Read Emails</button>

                    <button type="button" onClick={() => setCategory("web Parsing")}
                    >Web Parsing</button>

                    <button type="button" onClick={() => setCategory("Send Emails")}
                    >Send Emails</button>
                </div>
            </div>

            {/*job status dropdown*/}
            <select
                className="job-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}>
                
                <option value="start">Start Process</option>
                <option value="running">Running</option>
                <option value="completed">completed</option>
                <option value="stopped">Stopped</option>
            </select>

            {/*submit Button */}
            <button type="submit" className='submit-data'>
                Add Job
            </button>

        </form>      
    </div>
  );
};

export default JobForm


