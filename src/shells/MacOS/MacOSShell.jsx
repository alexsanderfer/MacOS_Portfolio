import React from 'react';
import {Dock, Home, Navbar, Welcome, StatusBar, HomeIndicator, Notch} from "#components";
import {Finder, Resume, Safari, Terminal, Text, Image, Contact, Photos} from "#windows";
import ShellSelector from '../../shared/components/ShellSelector';

const MacOSShell = () => {
    return (
        <main>
            <ShellSelector />
            <Notch/>
            <StatusBar/>
            <Navbar/>
            <Welcome/>
            <Home/>
            <Dock/>

            <Terminal/>
            <Safari/>
            <Resume/>
            <Finder/>
            <Photos/>

            <Text/>
            <Image/>

            <Contact/>

            <HomeIndicator/>
        </main>
    );
};

export default MacOSShell;
