import React from 'react';

const AddTutorials = () => {
    return (
        <div className='container mx-auto my-5'>
            <h2 className='text-green-600'>Add a Tutorial</h2>
            <form>
                {/* user name and user email row */}
                <div className='md:flex gap-3 mb-5'>
                    <div className='form-control md:w-1/2'>
                        <label className='label'>
                            <span className='label-text'>Name</span>
                        </label>
                        <label className='input-group'>
                            <input className='input input-bordered w-full focus:outline-none focus:border-green-500' type="text" name="name" placeholder='User Name'/>
                        </label>
                    </div>
                    <div className='form-control md:w-1/2'>
                        <label className='label'>
                            <span className='label-text'>Email</span>
                        </label>
                        <label className='input-group'>
                            <input name="email" defaultValue="" className='input input-bordered w-full focus:outline-none focus:border-green-500' type="email" placeholder='email' id="" />
                        </label>
                    </div>
                </div>
               {/* Tutorial image url and language row */}
               <div className='md:flex gap-3 mb-5'>
                    <div className='form-control md:w-1/2'>
                        <label className='label'>
                            <span className='label-text'>Tutorial Image URL</span>
                        </label>
                        <label className='input-group'>
                            <input name="tutorialPhoto" className='input input-bordered w-full focus:outline-none focus:border-green-500' type="text" placeholder='Tutorial Image URL' id="" />
                        </label>
                    </div>
                    <div className='form-control md:w-1/2'>
                        <label className='label'>
                            <span className='label-text'>Language</span>
                        </label>
                        <label className='input-group'>
                            <input name="language" className='input input-bordered w-full focus:outline-none focus:border-green-500' type="text" placeholder='language' id="" />
                        </label>
                    </div>
                </div>
                {/* description and price row */}
               <div className='md:flex gap-3 mb-5'>
                    <div className='form-control md:w-1/2'>
                        <label className='label'>
                            <span className='label-text'>Description</span>
                        </label>
                        <label className='input-group'>
                            <input name="description" className='input input-bordered w-full focus:outline-none focus:border-green-500' type="text" placeholder='Description' id="" />
                        </label>
                    </div>
                    <div className='form-control md:w-1/2'>
                        <label className='label'>
                            <span className='label-text'>Price</span>
                        </label>
                        <label className='input-group'>
                            <input name="price" className='input input-bordered w-full focus:outline-none focus:border-green-500' type="text" placeholder='Price' id="" />
                        </label>
                    </div>
                </div>
                <input type="submit" value="Add Tutorial" className='btn btn-block bg-gray-800 text-white' />
            </form>
        </div>
    );
};

export default AddTutorials;