import HeaderTaskDetailsComponent from "@/components/HeaderTaskDetailsComponent";
import { ArrowDatesIcon } from "@/components/icons/ArrowDatesIcon";
import { CheckBtnIcon } from "@/components/icons/CheckBtnIcon";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useEquipment } from "@/context/EquipmentContext";
import { Task } from "@/data/Types";
import { getAllTasksOfEquipment, updateTaskNotes, updateTaskStatus } from "@/utils/StorageProcess";
import { BlurView } from "expo-blur";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function TaskDetailsComponent() {
    const router = useRouter();
    const { id } = useLocalSearchParams();
    const activeEq = useEquipment();
    const [task, setTask] = useState<Task | null>(null);
    const [isModalVisible, setModalVisible] = useState(false);
    const [newNote, setNewNote] = useState('');

    useEffect(() => {
        const fetchTask = async () => {
        if (!id || !activeEq.activeEquipment?.id) return;

        const tasks = await getAllTasksOfEquipment(activeEq.activeEquipment.id);
        const found = tasks.find((t) => t.id === Number(id));
        setTask(found || null);
        };

        fetchTask();
    }, [id]);

    const handleMarkDone = async (taskId: number) => {
        await updateTaskStatus(taskId, 'done');

        if (activeEq.activeEquipment?.id) {
            const tasks = await getAllTasksOfEquipment(activeEq.activeEquipment.id);
            const updated = tasks.find((t) => t.id === taskId);
            setTask(updated || null);
        }
    };

    if (!task || !activeEq || !activeEq.activeEquipment) {
        return (
        <SafeAreaProvider style={styles.container}>
            <SafeAreaView style={styles.safeContainer}>
            <HeaderTaskDetailsComponent onAddNotePress={() => setModalVisible(true)}/>
            <ThemedView style={styles.body}>
                <ThemedText>Loading task...</ThemedText>
            </ThemedView>
            </SafeAreaView>
        </SafeAreaProvider>
        );
    }

    const activeEquipment = activeEq.activeEquipment;

    return (
        <SafeAreaProvider style={styles.container}>
            <SafeAreaView style={styles.safeContainer}>
                <HeaderTaskDetailsComponent onAddNotePress={() => setModalVisible(true)}></HeaderTaskDetailsComponent>
                <ThemedView style={styles.body}>
                    <ThemedView style={styles.taskCover}>
                        {task.status === 'to do' && <TouchableOpacity onPress={() => handleMarkDone(task.id)}>
                            <CheckBtnIcon></CheckBtnIcon>
                        </TouchableOpacity>}
                        
                        <ThemedView style={[styles.task, task.status === 'done' && styles.taskDone]}>
                            <ThemedView style={styles.header}>
                                <ThemedText
                                    type="defaultSemiBold"
                                    style={[styles.itemTitle, task.status === 'done' && styles.itemTitleDone]}
                                >
                                    {task.title}
                                </ThemedText>
                            </ThemedView>
                            
                            {task.desc !== '' && (
                                <ThemedText
                                    style={[styles.desc, task.status === 'done' && styles.descDone]}
                                    numberOfLines={2}
                                    ellipsizeMode="tail"
                                >
                                    {task.desc}
                                </ThemedText>
                            )}
        
                            {task.status === 'done' && (
                                <ThemedView style={styles.details}>
                                    <ThemedText style={[ styles.priority, styles.done ]}>
                                        {task.priority.toUpperCase()}
                                    </ThemedText>
                                    <ThemedText style={styles.doneDate}>{task.doneDate}</ThemedText>
                                </ThemedView>
                            )}
                        
                            {task.status !== 'done' && (
                                <ThemedView style={styles.details}>
                                    <ThemedText style={[
                                        styles.priority,
                                        styles[task.priority as 'high' | 'middle' | 'low']
                                    ]}>
                                        {task.priority.toUpperCase()}
                                    </ThemedText>
        
                                    <ThemedText style={styles.startDate}>{task.startDate}</ThemedText>
            
                                    {task.endDate !== '' && (
                                        <ThemedView style={styles.endDateCover}>
                                            <ArrowDatesIcon></ArrowDatesIcon>
                                            <ThemedText style={styles.endDate}>{task.endDate}</ThemedText>
                                        </ThemedView>
                                    )}
                                
                                </ThemedView>
                            )}
                        </ThemedView>
                    </ThemedView>
                    

                    <ThemedView style={styles.notes}>
                        {
                            task.notes.map((note, index) => (
                                <ThemedView key={index} style={styles.note}>
                                    <ThemedText type="defaultSemiBold" style={styles.noteDate}>{note.date}</ThemedText>
                                    <ThemedText style={styles.noteText}>{note.text}</ThemedText>
                                </ThemedView>
                            ))
                        }
                    </ThemedView>
                    
                </ThemedView>

                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={isModalVisible}
                    onRequestClose={() => setModalVisible(false)}
                >
                    <BlurView
                        intensity={8}
                        tint="light"
                        style={styles.overlayBlur}
                    >
                        <KeyboardAvoidingView
                            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                            style={styles.modalContainer}
                        >
                        
                            <View style={styles.modalView}>
                                <ThemedText type="defaultSemiBold" style={styles.modalTitle}>Add Note</ThemedText>
                                <TextInput
                                    value={newNote}
                                    onChangeText={setNewNote}
                                    placeholder="Enter a note"
                                    style={styles.textInput}
                                    multiline
                                />
                                <View style={styles.modalButtons}>
                                    <TouchableOpacity onPress={() => setModalVisible(false)}>
                                        <ThemedText>Cancel</ThemedText>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        onPress={async () => {
                                            if (!task || newNote.trim() === '') return;

                                            await updateTaskNotes(task.id, newNote);
                                            const updated = await getAllTasksOfEquipment(activeEquipment.id);
                                            const newTask = updated.find(t => t.id === task.id);
                                            setTask(newTask || null);
                                            setNewNote('');
                                            setModalVisible(false);
                                        }}
                                    >
                                        <ThemedText style={{ fontWeight: 'bold' }}>Save</ThemedText>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </KeyboardAvoidingView>
                    </BlurView>
                </Modal>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#e5ddd5',
		flex: 1,
    },
    safeContainer: {
		flex: 1,
        flexDirection: 'column',
	},
    body: {
        paddingHorizontal: 16,
        paddingTop: 16
    },
    taskCover: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16
    },

    taskDone: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: 'rgba(204, 199, 194, 1)'
    },

    task: {
        gap: 8,
        backgroundColor: 'rgba(34, 34, 34, 1)',
        padding: 16,
        borderRadius: 14,
        flex: 1
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: 'transparent',
    },
    itemTitle: {
        color: 'rgba(255, 255, 255, 1)',
        fontSize: 20,
        lineHeight: 25,
    },

    itemTitleDone: {
        color: 'rgba(34, 34, 34, 1)'
    },

    desc: {
        color: 'rgba(132, 132, 132, 1)',
    },

    descDone: {
        color: 'rgba(105, 100, 96, 1)'
    },

    details: {
        flexDirection: 'row',
        backgroundColor: 'transparent'
    },
    priority: {
        marginRight: 10,
        borderWidth: 1,
        borderRadius: 2,
        borderColor: 'rgba(132, 132, 132, 1)',
        paddingVertical: 4,
        paddingHorizontal: 6,
        fontSize: 10,
        lineHeight: 13
    },
    high: {
        borderColor: 'rgba(219, 76, 76, 1)',
        backgroundColor: 'rgba(219, 76, 76, 0.2)',
        color: 'rgba(219, 76, 76, 1)'
    },
    middle: {
        borderColor: 'rgba(219, 146, 76, 1)',
        backgroundColor: 'rgba(219, 146, 76, 0.2)',
        color: 'rgba(219, 146, 76, 1)'
    },
    low: {
        borderColor: 'rgba(132, 132, 132, 1)',
        backgroundColor: 'rgba(132, 132, 132, 0.2)',
        color: 'rgba(132, 132, 132, 1)'
    },
    done: {
        color: 'rgba(0, 190, 117, 1)',
        backgroundColor: 'rgba(0, 190, 117, 0.2)',
        borderColor: 'rgba(0, 190, 117, 1)'
    },
    startDate: {
        borderWidth: 1,
        borderRadius: 2,
        borderColor: 'rgba(132, 132, 132, 1)',
        color: 'rgba(132, 132, 132, 1)',
        paddingVertical: 4,
        paddingHorizontal: 6,
        fontSize: 10,
        lineHeight: 13
    },
    doneDate: {
        borderWidth: 1,
        borderRadius: 2,
        borderColor: 'rgba(132, 132, 132, 1)',
        color: 'rgba(132, 132, 132, 1)',
        paddingVertical: 4,
        paddingHorizontal: 6,
        fontSize: 10,
        lineHeight: 13
    },

    endDateCover: {
        gap: 2,
        flexDirection: 'row',
        backgroundColor: 'transparent',
        alignItems: 'center'
    },
    endDate: {
        borderWidth: 1,
        borderRadius: 2,
        borderColor: 'rgba(255, 255, 255, 1)',
        color: 'rgba(255, 255, 255, 1)',
        paddingVertical: 4,
        paddingHorizontal: 6,
        fontSize: 10,
        lineHeight: 13
    },

    notes: {
        gap: 16
    },
    note: {
        gap: 8
    },
    noteDate: {
        fontSize: 16,
        lineHeight: 20
    },
    noteText: {
        fontSize: 16,
        lineHeight: 20
    },



    modalContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },

    overlayBlur: {
        ...StyleSheet.absoluteFillObject,
    },

    modalView: {
        backgroundColor: 'rgba(245, 237, 228, 1)',
        borderTopLeftRadius: 6,
        borderTopRightRadius: 6,
        paddingBottom: 40,
        shadowColor: '#000',
        shadowOffset: {
        width: 0,
        height: -2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },

    modalTitle: {
        fontSize: 18,
        padding: 16,
        borderWidth: 1,
        borderColor: 'rgba(204, 199, 194, 1)',
        textAlign: 'center',
        color: 'rgba(105, 100, 96, 1)'
    },

    textInput: {
        borderWidth: 1,
        borderColor: 'rgba(204, 199, 194, 1)',
        borderRadius: 6,
        padding: 12,
        height: 100,
        margin: 16,
        textAlignVertical: 'top',
    },

    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16
    },
})
