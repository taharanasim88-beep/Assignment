
import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
} from "react-native";

// Wheel Picker Component
type WheelProps = {
  items: string[];
  selected: string;
  onSelect: (value: string) => void;
};

function WheelColumn({ items, selected, onSelect }: WheelProps) {
  const index = items.indexOf(selected);

  const visibleItems = [
    items[(index - 1 + items.length) % items.length],
    selected,
    items[(index + 1) % items.length],
  ];

  return (
    <View style={styles.wheelColumn}>
      {visibleItems.map((item, i) => (
        <Pressable
          key={`${item}-${i}`}
          onPress={() => onSelect(item)}
          style={styles.wheelItem}
        >
          <Text
            style={[
              styles.wheelText,
              i === 1
                ? styles.selectedWheelText
                : styles.fadedWheelText,
            ]}
          >
            {item}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

export default function Index() {

  // Time states
  const [hour, setHour] = useState("11");
  const [minute, setMinute] = useState("30");
  const [period, setPeriod] = useState("AM");

  // Days state
  const days = ["SU", "M", "T", "W", "TH", "F", "S"];

  const [selectedDays, setSelectedDays] = useState([
    "SU", "M", "T", "W", "S"
  ]);

  // Day selection function
  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(
        selectedDays.filter((item) => item !== day)
      );
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  // Save button function
  const saveTime = () => {
    Alert.alert(
      "Meditation Reminder Saved",
      `Time: ${hour}:${minute} ${period}\nDays: ${selectedDays.join(", ")}`
    );
  };

  return (
    <View style={styles.container}>

      {/* Heading */}
      <Text style={styles.heading}>
        What time would you{"\n"}like to meditate?
      </Text>

      <Text style={styles.description}>
        Any time you can commit to! We recommend{"\n"}
        first thing in the morning.
      </Text>

      {/* Time Picker */}
      <View style={styles.timePicker}>

        <WheelColumn
          items={[
            "1", "2", "3", "4", "5", "6",
            "7", "8", "9", "10", "11", "12"
          ]}
          selected={hour}
          onSelect={setHour}
        />

        <WheelColumn
          items={[
            "00", "01", "02", "03", "04", "05",
            "06", "07", "08", "09", "10", "11",
            "12", "13", "14", "15", "16", "17",
            "18", "19", "20", "21", "22", "23",
            "24", "25", "26", "27", "28", "29",
            "30", "31", "32", "33", "34", "35",
            "36", "37", "38", "39", "40", "41",
            "42", "43", "44", "45", "46", "47",
            "48", "49", "50", "51", "52", "53",
            "54", "55", "56", "57", "58", "59"
          ]}
          selected={minute}
          onSelect={setMinute}
        />

        <WheelColumn
          items={["AM", "PM"]}
          selected={period}
          onSelect={setPeriod}
        />

      </View>

      {/* Days Heading */}
      <Text style={styles.heading2}>
        Which day would you{"\n"}like to meditate?
      </Text>

      <Text style={styles.description}>
        Everyday is best, but we recommend picking{"\n"}
        at least five.
      </Text>

      {/* Week Days */}
      <View style={styles.daysContainer}>
        {days.map((day) => {
          const isSelected = selectedDays.includes(day);

          return (
            <Pressable
              key={day}
              onPress={() => toggleDay(day)}
              style={[
                styles.dayCircle,
                isSelected
                ? styles.activeDay
                : styles.inactiveDay,
              ]}
            >
              <Text
                style={[
                  styles.dayText,
                  !isSelected &&  styles.inactiveDayText,
                ]}
              >
                {day}
              </Text>
            </Pressable>
          );
        })}
        </View>

        <Pressable
          style={styles.saveButton}
          onPress={saveTime}
        >
          <Text style={styles.saveButton}>Save</Text>
        </Pressable>

        <Pressable 
        onPress={() => Alert.alert("Rimender skip")}
        >
         <Text style={styles.noThanks}>NO THANKS</Text>
        </Pressable>
      </View>
    
  );
}

// Styles

const styles = StyleSheet.create({

  container:{
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 12,
    paddingTop: 55,
  },

  heading: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#30303A",
    lineHeight: 27,
  },

  description: {
    fontSize: 13,
    color: "#B5B5BE",
    lineHeight: 20,
    marginTop: 10,
  },

   timePicker: {
    height: 130,
    backgroundColor: "#F4F3FA",
    borderRadius: 18,
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    paddingHorizontal: 12,
  },

  wheelColumn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  wheelItem: {
    height: 30,
    justifyContent: "center",
    alignItems: "center",
  },

  wheelText: {
    fontSize: 17,
  },

  selectedWheelText: {
    color: "#30303A",
    fontWeight: "bold",
    fontSize: 19,
  },

  fadedWheelText: {
    color: "#D2D1D9",
  },

  heading2: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#30303A",
    lineHeight: 27,
    marginTop: 25,
  },

  daysContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 22,
  },

  dayCircle: {
    width: 35,
    height: 35,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  activeDay: {
    backgroundColor: "#30303E",
  },

  inactiveDay: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E0E5",
  },

  dayText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "bold",
  },

  inactiveDayText: {
    color: "#B5B5BE",
  },

  saveButton: {
    height: 48,
    backgroundColor: "#8585F4",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 32,
  },

  saveText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "500",
  },

  noThanks: {
    textAlign: "center",
    color: "#30303A",
    fontSize: 12,
    marginTop: 15,
  },

});


