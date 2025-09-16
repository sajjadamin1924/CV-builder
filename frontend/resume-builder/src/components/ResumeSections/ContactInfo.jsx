import React from 'react'

const ContactInfo = ({ icon, iconBG, value }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="h-[30px] w-[30px] flex items-center justify-center rounded-full"
        style={{ backgroundColor: iconBG }}
      >
        {icon}
      </div>
      <p className="flex-1 break-all text-[12px] font-medium">{value}</p>
    </div>

  )
}

export default ContactInfo