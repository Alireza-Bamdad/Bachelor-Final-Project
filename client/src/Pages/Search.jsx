import  { useState } from 'react';

const Search = () =>{
  const [searchQuery, setSearchQuery] = useState('');

    return(
        <div>
        <h6>دنبال چی میگردی</h6>
        <div >
            <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="جستجو کنید..."
            />
        </div>
        </div>

    )
}