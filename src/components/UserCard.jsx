function UserCard({ user }) {
  return (
    <div className="card">
      <img src={user.picture.large} alt={user.name.first} />

      <h2>
        {user.name.title} {user.name.first} {user.name.last}
      </h2>

      <p>Email: {user.email}</p>

      <div className="info">
        <span>
          {user.location.city}, {user.location.country}{" "}
        </span>
      </div>

      <div className="badge">{user.gender}</div>
    </div>
  );
}

export default UserCard;
