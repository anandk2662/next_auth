const page = async({params}:any) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
        <h1>Profile page</h1>
        <p>{params.id}</p>

    </div>
  )
}

export default page
