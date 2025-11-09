import React from 'react'

const GalacticContactForm = () => {
    return (
        <div className='form'>
            <>
                <h1 className='heading'> contact us</h1>
                <section className='container'>
                    <form>
                        <div className='field'>
                            <p>name</p>
                            <input type="text" />
                        </div>
                        <div className='field'>
                            <p>Email</p>
                            <input type="email" />
                        </div>
                        <div className='field'>
                            <p>tel</p>
                            <input type="number" style={{ appearance: 'none', outline: 'none', border: 'none' }} />
                        </div>

                        <div className='form-button'>
                            <button type="submit">Submit</button>
                        </div>
                    </form>
                </section>
            </>
        </div>
    )
}

export default GalacticContactForm