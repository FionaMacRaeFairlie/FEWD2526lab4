import { useParams } from "react-router-dom";

const Person = ({ staff }) => {
  const { personId } = useParams();
  const currentItem = staff.filter((entry) => {
    return entry.staffId === personId;
  });
  const { fullName, bio } = currentItem[0];
  console.log(currentItem)
  return (
    <>
      <h4>Staff member: {fullName}</h4>
      <p>{bio}</p>
    </>
  );
};
export default Person;

