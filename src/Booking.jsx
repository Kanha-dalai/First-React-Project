    import React,{useState} from 'react'

    const Booking = () => {
        const [formData, setFormData] = useState(
            {
                from:"",
                to:"",
                date:"",
            }
        );

        const changeHandler =(e) =>{
            const {name,value} = e.target;
            setFormData({...formData,[name]:value})
        }

        const onSubmitHandler =(e) => {
            e.preventDefault();
            alert('Form submitted successfully');
            console.log(formData);
        }  

    return (
        <div>
        <form onSubmit={onSubmitHandler}>
            <div>
                From : <input type="text" name="from" value={formData.form} onChange={changeHandler}/>
            </div>
            <div>
                To : <input type="text" name="to" value={formData.to} onChange={changeHandler}/>
            </div>
            <div>
                Date : <input type="date" name="date" value={formData.date} onChange={changeHandler}/>
            </div>
            <div>
                Classes :
                <select
                    name="classes"
                    value={formData.classes}
                    onChange={changeHandler}
                >
                    <option value="">Select Class</option>
                    <option value="AC">AC</option>
                    <option value="Sleeper">Sleeper</option>
                </select>
            </div>
            <div>
                Select Ticket Type : <br/>
                Tatkal <input type="radio" name="type" value="Tatkal"/>
                General <input type="radio" name="type" value="General"/>
                DutyPass <input type="radio" name="type" value="DutyPass"/>
            </div>
            <div>
                <button type="submit">Submit</button>
            </div>
        </form>
        </div>
    )
    }

    export default Booking
