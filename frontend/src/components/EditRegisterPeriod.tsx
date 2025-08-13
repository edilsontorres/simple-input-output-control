import { useEffect, useState } from 'react';
import { listRegisters } from '../api/Registers';
import type { Register } from '../types/Registers';
import { RegisterList } from './RegisterList';

export const EditRegisterPeriod = () => {
    const [start, setStart] = useState('');
    const [end, setEnd] = useState('');
    const [registers, setRegisters] = useState<Register[]>([]);
    const [visibleResult, setVisibleResult] = useState(false);

    const loadDataByPeriod = async () => {
        const totalsRegisters = await listRegisters();
        setRegisters(totalsRegisters);
        setVisibleResult(true);

        const startDate = new Date(start);
        const endDate = new Date(end);

        const filteredRegisters = totalsRegisters.filter(register => {
            const registerDate = new Date(register.date);
            return registerDate >= startDate && registerDate <= endDate;
        });

        setRegisters(filteredRegisters);
    }

    useEffect(() => {
        if (registers.length > 0) {
            requestAnimationFrame(() => {
                window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
            });
        }
    }, [registers]);


    return (

        <div>
            <div className='flex'>
                <div className='flex flex-col items-center font-patrick text-[18px]'>
                    <h1 className='font-semibold'>Inicio</h1>
                    <label>
                        <input
                            type="date"
                            value={start}
                            onChange={e => setStart(e.target.value)}
                            className="bg-white border-b border-r border-l border-pink-300 outline-none px-1 h-12 mr-4"
                        />
                    </label>
                </div>
                <div className='flex flex-col items-center font-patrick text-[18px]'>
                    <h1 className='font-semibold'>Fim</h1>
                    <label>
                        <input
                            type="date"
                            value={end}
                            onChange={e => setEnd(e.target.value)}
                            className="bg-white border-b border-r border-l border-pink-300 outline-none px-1 h-12 mr-4"
                        />
                    </label>
                </div>
            </div>
            <div className='flex justify-star mt-2 mb-3'>
                <div className='flex p-2 rounded-t-md font-patrick font-semibold bg-pink-50 hover:bg-pink-100 hover:shadow-inner cursor-pointer'>
                    <button
                        className='cursor-pointer'
                        onClick={loadDataByPeriod}>
                        Buscar
                    </button>
                </div>
            </div>

            {visibleResult && (
                <div className='mb-8'>
                    <RegisterList registers={registers} updateRegisters={loadDataByPeriod} />
                </div>
            )}
        </div>
    );
};
