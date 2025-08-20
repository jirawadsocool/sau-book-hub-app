export default function Page({params}:{params:{adminId: string}}){

    const {adminId} = params
    console.log('Wow Wow Wow')

  return (
    <div>
        <h1 className="text-2xl text-center">
            สวัสดีคุณ: {adminId}
        </h1>
        <hr />
        <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nihil ipsam sint qui vel quas inventore laborum facilis eos eius rerum.
        </p>
    </div>
  )
}
