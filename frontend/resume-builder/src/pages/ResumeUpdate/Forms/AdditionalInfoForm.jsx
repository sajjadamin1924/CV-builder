import React from 'react'
import Input from '../../../components/inputs/Input'
import { LuPlus, LuTrash2 } from 'react-icons/lu'
import RatingInput from '../../../components/inputs/RatingInput'

const AdditionalInfoForm = ({ languages, interests, addArrayItem, removeArrayItem, updateArrayItem }) => {
    return (
        <div className="px-5 pt-5">
            <h2 className="text-lg font-semibold text-gray-900">Additional Info</h2>
            {/* Languages */}
            <div className="mt-6 ">
                <h3 className="text-sm mb-2 to-gray-700 font-semibold">Languages</h3>
                <div className="flex flex-col gap-4">
                    {languages?.map((lang, index) => (
                        <div className="border border-gray-200 rounded-lg relative p-4" key={index}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                                <Input
                                    label="Language"
                                    placeholder="e.g English ,spanish Arabic"
                                    type="text"
                                    value={lang.name || ""}
                                    onChange={({ target }) => updateArrayItem("languages", index, "name", target.value)}
                                />
                                <div>
                                    <label className="text-xs font-medium text-slate-600 mb-7 block">
                                        Proficiency
                                    </label>

                                    <RatingInput
                                        value={lang.progress || 0}
                                        onChange={(value) => updateArrayItem("languages", index, "progress", value)}
                                        total={5}
                                        activeColor="#0ea5e9"
                                        inActiveColor="#e0f2fe"
                                    />

                                </div>
                            </div>
                            {languages.length > 1 && (
                                <button
                                    type="button"
                                    className="absolute top-3 right-3 text-sm text-red-600 hover:underline cursor-pointer"
                                    onClick={() => removeArrayItem("languages", index)}
                                >
                                    <LuTrash2 />
                                </button>
                            )}
                        </div>
                    ))}
                    <button
                        type='button'
                        className='self-start flex items-center gap-2 px-4 py-2 rounded bg-purple-100 text-purple-800 text-sm font-medium hover:bg-purple-200 cursor-pointer '
                        onClick={() => addArrayItem("languages", { name: "", progress: 0 })}
                    >
                        <LuPlus /> Add Language
                    </button>
                </div>
            </div>
            {console.log(interests)}

            {/* interests section */}
            <div className="mt-8 mb-4">
                <h2 className="text-sm font-semibold text-gray-700">Interests</h2>
                <div className="flex flex-col">
                    {interests.map((interset, index) => (
                        <div className="rounded-lg relative " key={index}>
                                <Input
                                    placeholder="e.g reading"
                                    type="text"
                                    value={interset || ""}
                                    onChange={({ target }) => updateArrayItem("interests", index, null, target.value)}
                                />
                                {interests.length > 1 && (
                                    <button
                                        type="button"
                                        className="absolute top-6.5 right-3 text-sm text-red-600 hover:underline cursor-pointer"
                                        onClick={() => removeArrayItem("interests", index)}
                                    >
                                        <LuTrash2 />
                                    </button>
                                )}
                            </div>
                    ))}

                    <button
                        type='button'
                        className='self-start flex items-center gap-2 px-4 py-2 rounded bg-purple-100 text-purple-800 text-sm font-medium hover:bg-purple-200 cursor-pointer '
                        onClick={() => addArrayItem("interests", "")}
                    >
                        <LuPlus /> Add Interest
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdditionalInfoForm