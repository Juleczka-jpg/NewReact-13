import { useState } from 'react'

function CartCounter() {
    const [items, setItems] = useState(0);

    function handleAdd() {
        setItems(prev => prev + 1);
    }

    function handleAddFive() {
        setItems(prev => prev + 5);
    }

    function handleDouble() {
        setItems(prev => prev * 2);
    }

    function handleRemove() {
        setItems(prev => Math.max(0, prev - 1));
    }

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '20px',
        }}
        >
            <p>
                Przedmioty w koszyku: <strong style={{ fontSize: '32px' }}>
                    {items}
                </strong>
            </p>

            <button onClick={handleAdd}
                    style={{ width: '100px', padding: '8px' }}>
                Dodaj (+1)
            </button>
            <button onClick={handleAddFive}
                    style={{ width: '100px', padding: '8px' }}>
                Dodaj 5
            </button>
            <button onClick={handleDouble}
                    style={{ width: '100px', padding: '8px' }}>
                Podwój
            </button>
            <button onClick={handleRemove}
                    style={{ width: '100px', padding: '8px' }}>
                Usuń (-1)
            </button>
        </div>
  )
}

export default CartCounter