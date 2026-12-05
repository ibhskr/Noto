import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    Image,
    ImageSourcePropType,
    Linking,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from "react-native";
import { Text } from "../components/AppText";
import { GlassCard } from "../components/GlassCard";
import { useAppTheme } from "../theme/ThemeContext";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

type Member = {
  name: string;
  role: string;
  // Local file: require("../assets/images/name.jpg")  |  Remote: { uri: "https://..." }
  // Leave out to show initials instead.
  photo?: ImageSourcePropType;
  links: { label: string; icon: IconName; url: string }[];
};

// Add more people here and they will appear automatically in the Team section.
const team: Member[] = [
  {
    name: "Bhaskar Roy",
    role: "Lead Maintainer",
    photo: require("../../assets/images/bhaskar.jpg"),
    links: [
      {
        label: "Website",
        icon: "globe-outline",
        url: "https://ibhskr.github.io/",
      },
      {
        label: "LinkedIn",
        icon: "logo-linkedin",
        url: "https://www.linkedin.com/in/ibhskr/",
      },
    ],
  },
];

const values: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "ban-outline",
    title: "No ads, ever",
    text: "Nothing interrupts you while you think or write.",
  },
  {
    icon: "gift-outline",
    title: "Free to use",
    text: "Useful tools should be available to everyone.",
  },
  {
    icon: "people-outline",
    title: "Built together",
    text: "Open to people who want to build and improve.",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const open = (url: string) => {
  void Linking.openURL(url).catch(console.warn);
};

export default function AboutScreen() {
  const { colors, palette } = useAppTheme();
  const router = useRouter();
  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/");
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: 22, paddingTop: 58, paddingBottom: 50 }}
      showsVerticalScrollIndicator={false}
    >
      {/* <MenuButton /> */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignContent: "center",
        }}
      >
        <Text
          style={{
            color: colors.muted,
            letterSpacing: 2,
            fontSize: 10,
            fontWeight: "800",
          }}
        >
          ABOUT US
        </Text>
        <Pressable
          onPress={goBack}
          hitSlop={10}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Ionicons name="chevron-back" size={20} color={colors.primary} />
          <Text style={{ color: colors.primary, fontWeight: "700" }}>Back</Text>
        </Pressable>
      </View>
      <Text
        style={{
          color: colors.text,
          fontSize: 31,
          fontWeight: "800",
          marginTop: 8,
        }}
      >
        WeekEnd Engineering
      </Text>
      <Text
        style={{
          color: colors.muted,
          marginTop: 7,
          marginBottom: 24,
          lineHeight: 21,
        }}
      >
        The team behind Noto.
      </Text>

      {/* Mission */}
      <GlassCard style={{ marginBottom: 17 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            marginBottom: 10,
          }}
        >
          <View
            style={[styles.iconBubble, { backgroundColor: palette.primary }]}
          >
            <Ionicons name="rocket-outline" size={18} color="#fff" />
          </View>
          <Text
            style={[styles.heading, { color: colors.text, marginBottom: 0 }]}
          >
            Our purpose
          </Text>
        </View>
        <Text style={{ color: colors.muted, lineHeight: 21 }}>
          We make ad-free utility software: simple, dependable tools that
          respect your time and your attention.
        </Text>
      </GlassCard>

      {/* Values */}
      <GlassCard style={{ marginBottom: 17 }}>
        <Text style={[styles.heading, { color: colors.text }]}>
          What we believe
        </Text>
        <View style={{ gap: 14, marginTop: 6 }}>
          {values.map((v) => (
            <View
              key={v.title}
              style={{
                flexDirection: "row",
                gap: 12,
                alignItems: "flex-start",
              }}
            >
              <Ionicons
                name={v.icon}
                size={22}
                color={palette.primary}
                style={{ marginTop: 1 }}
              />
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.text, fontWeight: "700" }}>
                  {v.title}
                </Text>
                <Text
                  style={{
                    color: colors.muted,
                    fontSize: 12,
                    marginTop: 2,
                    lineHeight: 18,
                  }}
                >
                  {v.text}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </GlassCard>

      {/* Team */}
      <Text style={[styles.sectionLabel, { color: colors.muted }]}>
        THE TEAM
      </Text>
      {team.map((m) => (
        <GlassCard key={m.name} style={{ marginBottom: 17 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
            <View style={[styles.avatar, { backgroundColor: palette.primary }]}>
              {m.photo ? (
                <Image
                  source={m.photo}
                  style={styles.avatarImage}
                  resizeMode="cover"
                />
              ) : (
                <Text
                  style={{ color: "#fff", fontWeight: "800", fontSize: 18 }}
                >
                  {initials(m.name)}
                </Text>
              )}
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{ color: colors.text, fontWeight: "800", fontSize: 17 }}
              >
                {m.name}
              </Text>
              <Text style={{ color: colors.muted, fontSize: 12, marginTop: 2 }}>
                {m.role}
              </Text>
            </View>
          </View>
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 9,
              marginTop: 16,
            }}
          >
            {m.links.map((l) => (
              <Pressable
                key={l.label}
                onPress={() => open(l.url)}
                style={[
                  styles.linkChip,
                  {
                    backgroundColor: colors.surfaceAlt,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Ionicons name={l.icon} size={16} color={colors.text} />
                <Text
                  style={{
                    color: colors.text,
                    fontWeight: "700",
                    fontSize: 13,
                  }}
                >
                  {l.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </GlassCard>
      ))}

      {/* Join */}
      <View
        style={[
          styles.join,
          { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
        ]}
      >
        <Ionicons name="hand-right-outline" size={26} color={palette.primary} />
        <Text
          style={{
            color: colors.text,
            fontWeight: "800",
            fontSize: 17,
            marginTop: 10,
          }}
        >
          Want to join us?
        </Text>
        <Text
          style={{
            color: colors.muted,
            marginTop: 6,
            lineHeight: 21,
            textAlign: "center",
          }}
        >
          You're welcome on the team. Ping any team member above on social media
          and say hello.
        </Text>
        <Pressable
          onPress={() => open(team[0].links[team[0].links.length - 1].url)}
          style={[styles.cta, { backgroundColor: palette.primary }]}
        >
          <Ionicons name="chatbubble-ellipses-outline" size={18} color="#fff" />
          <Text style={{ color: "#fff", fontWeight: "700" }}>Get in touch</Text>
        </Pressable>
      </View>

      <Text
        style={{
          color: colors.muted,
          fontSize: 11,
          textAlign: "center",
          marginTop: 26,
        }}
      >
        © {new Date().getFullYear()} WeekEnd Engineering
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 17, fontWeight: "800", marginBottom: 6 },
  sectionLabel: {
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: "800",
    marginBottom: 12,
  },
  iconBubble: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImage: { width: "100%", height: "100%" },
  linkChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 14,
    borderWidth: 1,
  },
  join: { borderWidth: 1, borderRadius: 22, padding: 20, alignItems: "center" },
  cta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
  },
});
