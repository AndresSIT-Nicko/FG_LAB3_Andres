type StudentProps = {
  name: string;
  course: string;
};

function Student({ name, course }: StudentProps) {
  return (
    <>
      <p>Name: {name}</p>
      <p>Course: {course}</p>
    </>
  );
}

export default Student;
