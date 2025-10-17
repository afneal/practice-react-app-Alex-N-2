import React from 'react';

function ProfileCard({name, age, bio}) {
    return <h2 className="card">Name: {name}<br/>Age: {age}
    <br/>Bio: {bio}</h2>;
}

export default ProfileCard;
