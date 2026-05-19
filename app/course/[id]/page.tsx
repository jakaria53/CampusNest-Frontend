interface CoursePageProps {
  params: { id: string };
}

export default function CourseDetails({ params }: CoursePageProps) {
  const { id } = params;
  

  return (
    <div>
      <h1> Course Details</h1>
      <p>Bangla</p>
            <p>English</p>
          <p>c++</p>
      <p>math</p>  
          <p>java</p>


      <p> <h3>Showing details for course ID: {id}</h3></p>
    </div>
  );
}
