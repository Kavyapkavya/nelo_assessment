import React from 'react'

export default function ConfirmDialog({ title, message, onCancel, onConfirm }){
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
        <h4 className="font-semibold mb-2 text-gray-700">{title}</h4>
        <div className="mb-4 text-sm text-gray-600">{message}</div>
        <div className="flex justify-end gap-2">
          <button onClick={onCancel} className="px-3 py-1 border rounded">Cancel</button>
          <button onClick={onConfirm} className="px-3 py-1 bg-red-600 text-white rounded">Delete</button>
        </div>
      </div>
    </div>
  )
}
