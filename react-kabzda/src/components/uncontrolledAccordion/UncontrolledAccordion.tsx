import {AccordionBody} from './AccordionBody.tsx';
import {useReducer} from 'react';
import {AccordionTitle} from './AccordionTitle.tsx';
import { reducer, TOGGLE_COLLAPSED} from './reducer.tsx';


export const UncontrolledAccordion = () => {

    const [collapsed, dispatch] = useReducer(reducer,  {collapsed:false});
    return (
        <>
            <AccordionTitle title={'Menu'}
                            collapsed={collapsed}
                            onClick={()=>dispatch({type: TOGGLE_COLLAPSED})}/>
            {!collapsed && <AccordionBody/>}
        </>
    )
}