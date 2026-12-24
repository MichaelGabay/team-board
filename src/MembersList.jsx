const members = ['מיכאל', 'ישראל', 'בני', 'אלעזר']

function MemberList() {
  return (
    <ul>
      {members.map((name) => (
        <li>{name}</li>
      ))}
    </ul>
  )
}

export default MemberList
