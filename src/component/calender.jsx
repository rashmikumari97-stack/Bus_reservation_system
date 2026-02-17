import React from "react";
import DatePicker from "react-datepicker";
import 'react-datepicker/dist/react-datepicker.css';

 export const Calender =({selected, onSelect})=>{

    return(<DatePicker
        selected={selected}
        onChange={onSelect}
        className="border p-2 rounded w-full"
         dateFormat='dd/MM/yyyy'/>
    )
}