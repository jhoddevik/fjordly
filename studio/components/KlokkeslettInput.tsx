import React from 'react'
import {set, unset, type StringInputProps} from 'sanity'

export function KlokkeslettInput(props: StringInputProps) {
  const {elementProps, onChange, readOnly, value} = props
  return (
    <input
      {...elementProps}
      type="time"
      value={typeof value === 'string' ? value.slice(0, 5) : ''}
      readOnly={readOnly}
      onChange={(event) => {
        const neste = event.currentTarget.value
        onChange(neste ? set(neste) : unset())
      }}
      style={{
        font: 'inherit',
        padding: '0.5rem 0.75rem',
        border: '1px solid var(--card-border-color, #c9c7c4)',
        borderRadius: '3px',
        background: 'transparent',
        color: 'inherit',
        maxWidth: '12rem',
      }}
    />
  )
}
