'use client';

import React from 'react';
import Lottie from "react-lottie";
import * as animationData from '../../../../public/assets/lotties/loading.json';
import { useTranslations } from 'next-intl';

type LoadingProps = {
    route: string,
}

function LoadingPage({ route }: LoadingProps) {
    const trans = useTranslations("Global");

    const defaultOptions = {
        loop: true,
        autoplay: true,
        animationData: animationData,
        rendererSettings: {
            preserveAspectRatio: 'xMidYMid slice'
        }
    };

    return (
        <>
            <div className='w-[100vw] h-[100vh] bg-gray-200 flex justify-center'>
                <div className='self-center'>
                    <Lottie options={
                        defaultOptions
                    }
                        height={"300px"}
                        width={"300px"} />
                    <p className='text-black text-2xl flex justify-center'>{trans("please_waiting")}</p>
                </div>
            </div>
        </>
    )
}

export default LoadingPage