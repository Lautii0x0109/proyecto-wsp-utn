import React from 'react'

export default function ContactOptionWhatsapp(props)
{
    return (

        <div className='contacto'>

            <img className='imagen' src={props.url_profile}/>

            <div className='informacion'>

                <h2>{props.name}</h2>
                <p>{props.last_message_content}</p>

            </div>
            
            <div className='detalles'>

                <p>{props.last_message_time}</p>

                <div>

                    {props.is_pinned === true && <p>Fijado</p>}
                    {props.unread_messages > 0 && <p className="mensajes">{props.unread_messages}</p>}

                </div>

            </div>

            

        </div>

    )
}