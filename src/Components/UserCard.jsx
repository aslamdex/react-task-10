
function UserCard({ user }) {


    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4 md:p-8 bg-gray-50">

                {user.map((card) => (


                    <div key={card.id} className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">

                        <div className="p-6 md:p-8">

                            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-5 truncate">{card.name}</h2>

                            <div className="space-y-3 text-base md:text-lg text-gray-700">

                                <p className="flex flex-col sm:flex-row sm:items-center"><span className="font-semifold text-gray-800 min-w-[50px]">Email:</span>
                                    <span className="break-all"> {card.Email}</span></p>

                                <p className="flex flex-col sm:flex-row sm:items-center"><span className="font-semibold text-gray-800 min-w-[45px]">Role:</span>{card.Role}</p>

                            </div>

                        </div>

                    </div>




                ))}

            </div>

        </>
    )
}

export default UserCard