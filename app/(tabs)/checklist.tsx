import { ArrowDatesIcon } from '@/components/icons/ArrowDatesIcon';
import { CheckBtnIcon } from '@/components/icons/CheckBtnIcon';
import { TaskSettingsIcon } from '@/components/icons/TaskSettingsIcon';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useEquipment } from '@/context/EquipmentContext';
import { Task } from '@/data/Types';
import { getAllTasksOfEquipment, updateTaskStatus } from '@/utils/StorageProcess';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function ChecklistScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const activeEq = useEquipment();
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      const fetchTasks = async () => {
        if (activeEq.activeEquipment?.id) {
          const all = await getAllTasksOfEquipment(activeEq.activeEquipment.id);

          setTasks(all);
        } else {
          setTasks([]);
        }
      };

      fetchTasks();
    }, [activeEq.activeEquipment?.id])
  );

  const handleMarkDone = async (taskId: number) => {
    await updateTaskStatus(taskId, 'done');
    
    if (activeEq.activeEquipment?.id) {
      const all = await getAllTasksOfEquipment(activeEq.activeEquipment.id);
      setTasks(all);
    }
  };

  const isOverdue = (date: string): boolean => {
    if (!date) return false;

    const [dd, mm, yy] = date.split('.').map(Number);
    if (isNaN(yy) || isNaN(mm) || isNaN(dd)) return false;

    const fullYear = yy < 100 ? 2000 + yy : yy;
    const endDate = new Date(fullYear, mm - 1, dd);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);

    return endDate < today;
  };

  return (
    <SafeAreaProvider style={styles.container}>
      <SafeAreaView style={styles.safeContainer}>
        <ThemedText style={styles.title} type="title">CHECKLIST</ThemedText>

        { tasks.length === 0 ? 
          (<ThemedText style={styles.noTasks}>There are no tasks here yet</ThemedText>) :
          (
            <ScrollView
              style={styles.list}
              contentContainerStyle={{gap: 8}}
              showsVerticalScrollIndicator={false}
            >
              {tasks.map((item, index) => (
                <ThemedView style={styles.taskCover} key={index}>
                  {item.status === 'to do' && <TouchableOpacity onPress={() => handleMarkDone(item.id)}>
                    <CheckBtnIcon></CheckBtnIcon>
                  </TouchableOpacity>}
                  
                  <ThemedView style={[styles.task, item.status === 'done' && styles.taskDone]}>
                    <ThemedView style={styles.header}>
                      <ThemedText
                        type="defaultSemiBold"
                        style={[styles.itemTitle, item.status === 'done' && styles.itemTitleDone]}
                      >
                        {item.title}
                      </ThemedText>
                      
                      <TouchableOpacity onPress={() => (router.push(`/(tabs)/tasks/${item.id}`))}>
                        <TaskSettingsIcon isBlack={item.status === 'done'}></TaskSettingsIcon>
                      </TouchableOpacity>
                      
                    </ThemedView>
                    {item.desc !== '' && (
                      <ThemedText
                        style={[styles.desc, item.status === 'done' && styles.descDone]}
                        numberOfLines={2}
                        ellipsizeMode="tail"
                      >
                        {item.desc}
                      </ThemedText>
                    )}

                    {item.status === 'done' && (
                      <ThemedView style={styles.details}>
                        <ThemedText style={[ styles.priority, styles.done ]}>
                          {item.priority.toUpperCase()}
                        </ThemedText>
                        <ThemedText style={styles.doneDate}>{item.doneDate}</ThemedText>
                      </ThemedView>
                    )}
                    
                    {item.status !== 'done' && (
                      <ThemedView style={styles.details}>
                        <ThemedText style={[
                          styles.priority,
                          styles[item.priority as 'high' | 'middle' | 'low']
                        ]}>
                          {item.priority.toUpperCase()}
                        </ThemedText>

                        <ThemedText style={styles.startDate}>{item.startDate}</ThemedText>

                        {item.endDate !== '' && (
                          <ThemedView style={styles.endDateCover}>
                            <ArrowDatesIcon></ArrowDatesIcon>
                            <ThemedText style={[styles.endDate, isOverdue(item.endDate) && styles.endDateOverdue]}>{item.endDate}</ThemedText>
                          </ThemedView>
                        )}
                        
                      </ThemedView>
                    )}
                    
                  </ThemedView>
                </ThemedView>)
              )}
            </ScrollView>
          )
        }
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
		backgroundColor: '#e5ddd5',
		flex: 1,
	},
	safeContainer: {
		flex: 1,
    flexDirection: 'column',
    paddingHorizontal: 16,
	},
  title: {
    paddingBottom: 20
  },
  noTasks: {
    color: 'rgba(105, 100, 96, 1)'
  },

  list: {
  },
  taskCover: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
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

  endDateOverdue: {
    borderColor: 'rgba(219, 76, 76, 1)',
    color: 'rgba(219, 76, 76, 1)'
  }
  
});
