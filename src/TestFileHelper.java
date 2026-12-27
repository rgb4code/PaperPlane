import java.util.ArrayList;
import java.util.List;


public class TestFileHelper {

    public static void main(String[] args) {
        String folder = "test_data";

        List<String> rows = new ArrayList<>();
        rows.add(FileHelper.joinFields(new String[]{"MH1234", "Tokyo", "10:30", "1", "Gate A3", "Waiting"}));
        rows.add(FileHelper.joinFields(new String[]{"AK5678", "Seoul", "11:00", "2", "Gate B1", "Waiting"}));

        boolean saved = FileHelper.saveLines(folder, "flights.txt", rows);
        System.out.println("saved? " + saved);

        List<String> loaded = FileHelper.loadLines(folder, "flights.txt");

        for (int i = 0; i < loaded.size(); i++) {
            String line = loaded.get(i);
            String[] parts = FileHelper.splitFields(line);

            for (int j = 0; j < parts.length; j++) {
                System.out.print(parts[j] + " ");
            }
            System.out.println();
        }

        System.out.println("ghost file: " + FileHelper.loadLines(folder, "ghost.txt"));
    }
}
